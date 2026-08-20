import Greeting from "./components/Greeting";
import Weather from "./components/Weather";

const App = () => {
  const allStudents = [
    {
      studentName: "Ammar",
      grade: 101,
      city: "Manama",
      age: 22,
    },
    {
      studentName: "Ali",
      grade: 102,
      city: "Manama2",
      age: 22,
    },
    {
      studentName: "Sadeq",
      grade: 103,
      city: "Manama3",
      age: 21,
    },
  ];

  const weatherData = [
    {
      day: "Saturday",
      tempreture: 70,
    },
    {
      day: "Sunday",
      tempreture: 50,
    },
    {
      day: "Monday",
      tempreture: 40,
    },
    {
      day: "Tuesday",
      tempreture: 80,
    },
    {
      day: "Wednesday",
      tempreture: 10,
    },
  ];

  return (
    <>
      <h1>Welcome to my App</h1>
      {allStudents.map((student) => (
        <div key={student.studentName}>
          <Greeting {...student} />
        </div>
      ))}

      {weatherData.map(weather => (
        <div key={weather.tempreture}>
          <Weather {...weather} />
        </div>
      ))}
    </>
  );
};

export default App;
