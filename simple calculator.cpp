#include <iostream>
using namespace std;

void calculator()
{
    cout << "Available Operations:" << endl;
    cout << "1. Addition" << endl;
    cout << "2. Subtraction" << endl;
    cout << "3. Multiplication" << endl;
    cout << "4. Division" << endl;

    // Get user's operation choice
    int choice;
    cout << "Enter the number of your chosen operation: ";
    cin >> choice;

    // Get user's input for two numbers
    double num1, num2;
    cout << "Enter the first number: ";
    cin >> num1;
    cout << "Enter the second number: ";
    cin >> num2;

    switch (choice)
    {
    case 1:
        cout << num1 << " + " << num2 << " = " << num1 + num2 << endl;
        break;
    case 2:
        cout << num1 << " - " << num2 << " = " << num1 - num2 << endl;
        break;
    case 3:
        cout << num1 << " * " << num2 << " = " << num1 * num2 << endl;
        break;
    case 4:
        if (num2 != 0)
        {
            cout << num1 << " / " << num2 << " = " << num1 / num2 << endl;
        }
        else
        {
            cout << "Error: Division by zero is not allowed." << endl;
        }
        break;
    default:
        cout << "Error: Invalid operation choice." << endl;
    }
}

int main()
{
    calculator();
    return 0;
}