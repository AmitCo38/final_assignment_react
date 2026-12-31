const users = [];

export function getUserByUsername(username) {

    return users.find(user => user.username === username);

}

export function addUser(username, passwordHash, salt) {

    const newUser = {
        id: users.length + 1,
        username: username,
        passwordHash: passwordHash,
        salt: salt
    };

    users.push(newUser);

    return newUser;
}