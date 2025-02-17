#include <iostream>
using namespace std;

char board[3][3] = {{' ', ' ', ' '}, {' ', ' ', ' '}, {' ', ' ', ' '}};
char player = 'X';

void displayBoard()
{
    cout << "\t\t\t|     |     |     |" << endl;
    cout << "\t\t\t|  " << board[0][0] << "  |  " << board[0][1] << "  |  " << board[0][2] << "  |" << endl;
    cout << "\t\t\t|     |     |     |" << endl;
    cout << "\t\t\t_______________________" << endl;
    cout << "\t\t\t|     |     |     |" << endl;
    cout << "\t\t\t|  " << board[1][0] << "  |  " << board[1][1] << "  |  " << board[1][2] << "  |" << endl;
    cout << "\t\t\t|     |     |     |" << endl;
    cout << "\t\t\t_______________________" << endl;
    cout << "\t\t\t|     |     |     |" << endl;
    cout << "\t\t\t|  " << board[2][0] << "  |  " << board[2][1] << "  |  " << board[2][2] << "  |" << endl;
    cout << "\t\t\t|     |     |     |" << endl;
}

void checkWin()
{
    for (int i = 0; i < 3; i++)
    {
        if (board[i][0] == board[i][1] && board[i][1] == board[i][2] && board[i][0] != ' ')
        {
            cout << "Player " << player << " wins!" << endl;
            exit(0);
        }
        if (board[0][i] == board[1][i] && board[1][i] == board[2][i] && board[0][i] != ' ')
        {
            cout << "Player " << player << " wins!" << endl;
            exit(0);
        }
    }
    if (board[0][0] == board[1][1] && board[1][1] == board[2][2] && board[0][0] != ' ')
    {
        cout << "Player " << player << " wins!" << endl;
        exit(0);
    }
    if (board[0][2] == board[1][1] && board[1][1] == board[2][0] && board[0][2] != ' ')
    {
        cout << "Player " << player << " wins!" << endl;
        exit(0);
    }
}

int main()
{
    cout << "\t *******************************************" << endl;
    cout << "\t\t\t W E L C O M E" << endl;
    cout << "\t *******************************************" << endl;
    cout << endl;

    displayBoard();

    while (true)
    {
        int move;
        cout << "Player " << player << ", enter your move (1-9): ";
        cin >> move;

        int row = (move - 1) / 3;
        int col = (move - 1) % 3;

        if (board[row][col] != ' ')
        {
            cout << "Space already occupied. Please try again." << endl;
            continue;
        }

        board[row][col] = player;
        checkWin();

        displayBoard();

        player = (player == 'X') ? 'O' : 'X';
    }

    return 0;
}