export interface room {
    name: string;
    password: string;
    amountOfPlayers: number;
    players: string[];
    currentSecretWord: string;
    hints: string[];
}