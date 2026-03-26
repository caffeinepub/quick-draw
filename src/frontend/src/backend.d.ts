import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Word {
    word: string;
    category: string;
}
export interface HighScore {
    timestamp: Time;
    playerName: string;
    points: bigint;
}
export interface backendInterface {
    getAllWords(): Promise<Array<Word>>;
    getLeaderboard(): Promise<Array<HighScore>>;
    saveHighScore(playerName: string, points: bigint): Promise<void>;
}
