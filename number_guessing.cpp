#include <iostream>
#include <ctime>
#include <cstdlib>

using namespace std;

int main()
{
    // seed for random number generation
    srand(time(0));

    // generate a random number between 1 and 100
    int numberToGuess = rand() % 100 + 1;
    int numberOfTries = 0;

    cout << "\t *******************************************" << endl;
    cout << "\t\t\t W E L C O M E" << endl;
    cout << "\t *******************************************" << endl;
    cout << endl;
    cout << "\t I'm thinking of a number between (1 - 100)" << endl;

    while (true)
    {
        int guess;
        cout << "\n\t\tTake a guess: ";
        cin >> guess;
        numberOfTries++;

        if (guess < numberToGuess)
        {
            cout << "Too low! Try again." << endl;
        }
        else if (guess > numberToGuess)
        {
            cout << "Too high! Try again." << endl;
        }
        else
        {
            cout << "\t *******************************************************" << endl;
            cout << "\t\t\t C O N G R A T U L A T I O N S" << endl;
            cout << "\t *******************************************************" << endl;
            cout << endl;
            cout << "You found the number in " << numberOfTries << " tries." << endl;
            break;
        }
    }

    return 0;
}