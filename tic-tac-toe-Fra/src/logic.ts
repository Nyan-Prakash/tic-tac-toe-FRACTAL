
export type Player = "X" | "O";

export type Cell = Player | undefined;

export type GameState = {
    currentPlayer: Player,
    winner: Player | undefined,
    board: Cell[][],
}

export const intitalGameState: GameState = {
    currentPlayer: "X",
    winner: undefined,
    board: Array.from({ length: 3 }, () =>
    Array.from({ length: 3 }, () => undefined)
  ),
}

export function makeMove(GameState: GameState, row: number, col: number): GameState {
    const newState = structuredClone(GameState);

    if(GameState.board[row][col] === "X" || GameState.board[row][col] === "O")
    {
        return GameState
    }
    else
    {
        newState.board[row][col] = GameState.currentPlayer;
        newState.currentPlayer = (newState.currentPlayer === "X") ? "O" : "X";
        newState.winner = checkWinner(newState);
        return newState
    }
    
    
}

export function checkWinner(gameState: GameState): Player | undefined {


    //rows
    for(let i = 0; i < 2; i++)
    {
        if (gameState.board[i][1] === gameState.board[i][0] && gameState.board[i][1] === gameState.board[i][2])
        {
            return gameState.board[i][0]
        }
    }

    //cols
    for(let i = 0; i < 2; i++)
    {
        if (gameState.board[1][i] === gameState.board[0][i] && gameState.board[1][i] === gameState.board[2][i])
        {
            return gameState.board[0][i]
        }
    }


    if (gameState.board[0][0] === gameState.board[1][1] && gameState.board[1][1] === gameState.board[2][2])
    {
        return gameState.board[0][0]
    }
    if (gameState.board[0][2] === gameState.board[2][0] && gameState.board[1][1] === gameState.board[0][2])
    {
        return gameState.board[0][2]
    }
    




    return undefined

}
