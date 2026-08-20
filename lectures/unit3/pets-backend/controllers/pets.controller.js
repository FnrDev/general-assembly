const router = require("express").Router();
const Pet = require("../models/Pet");
const mongoose = require("mongoose");

function checkIfIdIsValid(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.petId)) {
    return res.status(404).json({ message: "No pet matching id provided" });
  }
  next()
}

router.post("/", async (req, res) => {
  try {
    const { name, age, breed } = req.body;
    const createdPet = await Pet.create({
      name,
      age,
      breed,
    });

    res.status(201).json(createdPet);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Pet with this name already exists"
      })
    }
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const allPets = await Pet.find();
    res.status(200).json(allPets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:petId", checkIfIdIsValid, async (req, res) => {
  try {
    const foundPet = await Pet.findById(req.params.petId);
    if (!foundPet) {
      return res.status(404).json({ message: "No pet matching id provided" });
    }
    res.status(200).json(foundPet);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:petId", checkIfIdIsValid, async (req, res) => {
  try {
    const { name, age, breed } = req.body;
    const updatedPet = await Pet.findByIdAndUpdate(
      req.params.petId,
      { name, age, breed },
      { new: true, runValidators: true },
    );
    if (!updatedPet) return res.status(404).json({ message: 'No pet matching id provided' })

    res.status(200).json(updatedPet);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({
        message: err.message,
      });
    }
    res.status(500).json({ message: err.message });
  }
});


// Exercise 1: create delete route. Ask Omar for help if you neeed

router.delete('/:petId', checkIfIdIsValid, async (req, res) => {
  try {

    const deletedPet = await Pet.findByIdAndDelete(req.params.petId)
    if (!deletedPet) {
      return res.status(404).json({ message: "No pet matching id provided" });
    }
    res.status(200).json(deletedPet)

  } catch (err) {
    res.status(500).json({ message: err.message });

  }
})


module.exports = router;
