def take_order(order_item, price, *args):
    print(order_item)
    print(f'{price}BD')
    print(args)

take_order('Small Coffe', 2, 'Extra ICE', 'Light Sugar')

def search(model, **kwargs):
    print(model)
    print(kwargs)

search('Books', region='Bahrain', is_best_seller = True)

double_number = lambda num1 : num1 * 2

print(double_number(2))

my_nums = [10, 20, 5, 7, 35, 42, 15, 26]

def compare_functions(num1):
    return num1 < 25

all_numbers_below_25 = list(filter(compare_functions, my_nums))
print(all_numbers_below_25)

area_of_triangle = lambda base, width : (base * width) / 2

print(area_of_triangle(5, 10))