console.log('intro to javascript objects')

const myStudent = {
    name: 'ahmed',
    phoneNumber: '38266456',
    city: 'Manama',
    languages: ['Arabic', 'English'],
    age: 22,
}

myStudent.homeAddress = '123 Main Street'


myStudent.city = 'Saar'

console.log(myStudent)

// deleting a key
delete myStudent.city

console.log(myStudent)

myStudent.homeAddress = {
    street: 'main',
    streetNumber: 123,
    blockNumber: 346
}

console.log(myStudent.homeAddress)

const allStudents = [
    {
        studentName: 'Ali'
    },
    {
        studentName: 'Basem'
    },
    {
        studentName: 'Sadeq'
    }
]

for (const student of allStudents) {
    console.log(student.studentName)
}

/*
Exercise 1:
Loop through this array of objects
console.log the following string:
"I am [teacherName] and I am from [country]"
*/
const allTeachers =
    [
        { teacherName: "Omar", country: 'Saudi Arabia', languages: ['English', ' Half Arabic'] },
        { teacherName: "Zaid", country: 'Bahrain', languages: ['English', 'Arabic'] },
        { teacherName: "Israa", country: 'Bahrain', languages: ['English', 'Arabic'] }
    ]

// BONUS: print all the languages the teachers speak like follows (Hint: Nested loops):
// "I am [teacherName] and I am from [country] and I speak these languages:"

for (const teacher of allTeachers) {
    console.log(`I am ${teacher.teacherName} and I am from ${teacher.country} and I speak these languages ${teacher.languages.join(", ")}`)
}

const newStudent = {
    studentName: 'Ahmed',
    sayHi: function () {
        console.log(`Hi ${this.studentName}`)
    }
}

newStudent.sayHi()

const ahmedAccount = {
    owner: "ahmed",
    balance: 1000,
    withdraw: function (amount) {
        ahmedAccount.balance -= amount
    }
}

ahmedAccount.withdraw(100)

console.log(ahmedAccount)

const companyData = {
  name: "TechNova Corp",
  founded: 2012,
  departments: [
    {
      name: "Engineering",
      manager: {
        name: "Alice Johnson",
        age: 38,
        contact: {
          email: "alice.j@technova.com",
          phone: "555-0123",
          address: {
            city: "San Francisco",
            zip: 94107,
            coordinates: { lat: 37.7749, lng: -122.4194 }
          }
        }
      },
      employees: [
        {
          id: 101,
          name: "Bob Lee",
          role: "Full Stack Developer",
          skills: ["JavaScript", "React", "Node.js"],
          projects: [
            {
              name: "Project Atlas",
              budget: 120000,
              completed: false,
              tasks: [
                { title: "Build API", done: true },
                { title: "Create UI", done: false }
              ]
            },
            {
              name: "Project Pulse",
              budget: 80000,
              completed: true,
              performance: { bugsFixed: 32, commits: 200, hoursWorked: 450 }
            }
          ]
        },
        {
          id: 102,
          name: "Sara Kim",
          role: "DevOps Engineer",
          skills: ["AWS", "Docker", "Kubernetes"],
          certifications: [
            { name: "AWS Solutions Architect", year: 2020 },
            { name: "CKA", year: 2021 }
          ],
          projects: [
            {
              name: "Project Atlas",
              completed: false,
              environments: ["staging", "production"],
              servers: [
                { name: "staging-server-1", status: "active" },
                { name: "prod-server-2", status: "maintenance" }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "Marketing",
      manager: {
        name: "David Stone",
        age: 45,
        contact: {
          email: "david.s@technova.com",
          phone: "555-0456",
          address: {
            city: "New York",
            zip: 10001,
            coordinates: { lat: 40.7128, lng: -74.006 }
          }
        }
      },
      employees: [
        {
          id: 201,
          name: "Emily Chen",
          role: "SEO Specialist",
          campaigns: [
            {
              name: "AdBoost Q3",
              performance: { impressions: 120000, clicks: 8000, conversions: 1200 }
            },
            {
              name: "Brand Awareness 2025",
              performance: { impressions: 500000, clicks: 22000, conversions: 4500 }
            }
          ]
        }
      ]
    }
  ]
}