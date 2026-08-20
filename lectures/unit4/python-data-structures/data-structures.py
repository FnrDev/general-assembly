print('Data Structures Lesson')

# List
my_students = ['Ammar', 'Ahmed', 'Basem']

# python supports negative index
print(my_students[-1])

print(len(my_students))

print(list(map(lambda student : student + ' is taking SEB 13', my_students)))

my_students.append('Sayed Ali')

my_students.extend(['Sadeq', 'Faisal'])

print(my_students)

my_students.pop()

print(my_students)

my_students.pop(2)

print(my_students)

my_students.insert(1, 'Ali')
print(my_students)

my_students.clear() # remove all items from list

my_students.extend(['Fatema', 'Zahraa', 'Zainab'])
print(my_students)

# loop through list
for student in my_students:
    print(student)

print(list(enumerate(my_students)))

for index, student in enumerate(my_students):
    print(f'{index}. ${student}')

# declaring a tuple
colors = ('red', 'white')
print(colors[0])

print(my_students)

print(my_students[0:2])

my_students.extend(['Walaa', 'Hoor'])

print(my_students)

print(my_students[1:])
print(my_students[:4])
print(my_students[:]) # make new copy of array

my_students[1:3] = ['Bushra', 'Zahera']
my_students[2:2] = ['Nadia', 'Shaikha'] # add new element between them without removing the exisiting one

# remove many elements
print(my_students)

del my_students[1:3]
print(my_students)

print('-----------------------------------')
# Dictionaries
ga_student = {
    "name": "Basem",
    "course": "SEB",
    "favorite_language": "JavaScript"
}

# printin key/value pair
print(ga_student['favorite_language'])

ga_student['course'] = 'Data Analytics'
print(ga_student)

ga_student['cpr'] = 123456789
print(ga_student)

# removing key/value pair
del ga_student['course']
print(ga_student)

for key, value in ga_student.items():
    print(f'{key}: {value}')

# like ga_student['course']
print(ga_student.get('course', 'seb')) # second argument is the default value if key not exisits

try:
    print('hello')
except:
    print('mo')
finally:
    print('After always runs')