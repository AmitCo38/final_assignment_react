
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getUserByUsername, addUser } from "../dal/users.dal.js";

export function registerService(username, password) {

    if(typeof username !== "string" || !username.trim()){
        throw new Error("ENTER YOUR USER NAME");
    }

    username = username.trim();

    if(typeof password !== "string" || password.length < 6){
        throw new Error("PASSWORD MUST HAVE AT LEAST 6 CHARACTERS");
    }

    const existingUser = getUserByUsername(username);

    if(existingUser){
        throw new Error("USERNAME ALREADY EXISTS");
    }

    const salt = randomBytes(16).toString("hex");

    const passwordHash = scryptSync(password, salt, 64).toString("hex");

    const user = addUser(username, passwordHash, salt);

    return {
        id: user.id,
        username: user.username
    };
}

export function loginService(username, password) {

    if(typeof username !== "string" || typeof password !== "string"){
        throw new Error("ENTER USERNAME AND PASSWORD");
    }

    const user = getUserByUsername(username.trim());

    if(!user){
        throw new Error("INVALID USERNAME OR PASSWORD");
    }

    const passwordHash = scryptSync(password, user.salt, 64);

    const savedHash = Buffer.from(user.passwordHash, "hex");

    if(!timingSafeEqual(passwordHash, savedHash)){
        throw new Error("INVALID USERNAME OR PASSWORD");
    }

    return {
        id: user.id,
        username: user.username
    };
}
