import itertools
import math

def solve24(numbers):
    if len(numbers) == 1:
        return abs(numbers[0] - 24) < 1e-6
    
    for i in range(len(numbers)):
        for j in range(len(numbers)):
            if i == j:
                continue
            
            a, b = numbers[i], numbers[j]
            rest = [numbers[k] for k in range(len(numbers)) if k != i and k != j]
            
            if solve24([a + b] + rest):
                return True
            if solve24([a - b] + rest):
                return True
            if solve24([a * b] + rest):
                return True
            if b != 0 and solve24([a / b] + rest):
                return True
    
    return False

def has_solution(numbers):
    permutations = itertools.permutations(numbers)
    for p in permutations:
        if solve24(list(p)):
            return True
    return False

def find_expression(numbers):
    if len(numbers) == 1:
        if abs(numbers[0][0] - 24) < 1e-6:
            return numbers[0][1]
        return None
    
    for i in range(len(numbers)):
        for j in range(len(numbers)):
            if i == j:
                continue
            
            a_val, a_expr = numbers[i]
            b_val, b_expr = numbers[j]
            rest = [numbers[k] for k in range(len(numbers)) if k != i and k != j]
            
            result = find_expression([(a_val + b_val, f"({a_expr} + {b_expr})")] + rest)
            if result:
                return result
            
            result = find_expression([(a_val - b_val, f"({a_expr} - {b_expr})")] + rest)
            if result:
                return result
            
            result = find_expression([(a_val * b_val, f"({a_expr} * {b_expr})")] + rest)
            if result:
                return result
            
            if abs(b_val) > 1e-6:
                result = find_expression([(a_val / b_val, f"({a_expr} / {b_expr})")] + rest)
                if result:
                    return result
    
    return None

def solve(numbers):
    if len(numbers) != 4:
        return None
    
    permutations = itertools.permutations([(n, str(n)) for n in numbers])
    for p in permutations:
        expr = find_expression(list(p))
        if expr:
            return expr
    return None

if __name__ == "__main__":
    print("欢迎来到24点游戏！")
    print("请输入4个数字（1-99），用空格分隔：")
    
    while True:
        try:
            input_str = input("输入数字: ")
            numbers = list(map(int, input_str.strip().split()))
            
            if len(numbers) != 4:
                print("请输入恰好4个数字！")
                continue
            
            if any(n < 1 or n > 99 for n in numbers):
                print("数字必须在1-99之间！")
                continue
            
            expression = solve(numbers)
            if expression:
                print(f"解法: {expression} = 24")
            else:
                print("无解")
                
        except ValueError:
            print("请输入有效的数字！")
        except KeyboardInterrupt:
            print("\n游戏结束！")
            break