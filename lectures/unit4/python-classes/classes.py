class Dog():
    def __init__(self, name, age=0):
        self.name = name
        self.age = age

    def bark(self):
        print(f'{self.name} says woof!')

    def __str__(self):
        return f'The dog named {self.name} is {self.age} years old.'

ruby = Dog('Ruby', 3)
print(ruby.name, ruby.age)

class Student():
    def __init__(self, name, country='Bahrain'):
        self.name = name
        self.country = country

    def __str__(self):
        return f'my name is {self.name} and I am from {self.country}'

ahmed = Student('ahmed')
print(ahmed)

print(dir(ruby))