class Character():
    def __init__(self, name, health, level):
        self.name = name
        self.health = health
        self.level = level

    def describe(self):
        print(f'Name: {self.name} | Health {self.health} | Level: {self.level}')

    def takeDamage(self, amount):
        self.health = self.health - amount
        print(f'{self.name} takes {amount} damage, Remaining health: {self.health}')


class Warrior(Character):
    def __int__(self, name, health=100, level=4):
        super().__init__(name, health, level)

    def attack(self, target):
        damage = self.level * 5
        target.health -= damage
        print(f"{self.name} attacks {target.name} for {damage} damage!")

    
