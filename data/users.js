let users = [];
let nextId = 1

function createUser(user){
    user.id = nextId++
    users.push(user)
    return user
}

function findUserByEmail(email){
    return users.find(t => t.email === email)
}    

function getUserById(id){
    return users.find( t => t.id === id )
}

function updateUserPreferences(id, preferences){
    const user = getUserById(id)
    if (!user) return null
    user.preferences = preferences
    return user
}

module.exports = {
    createUser,
    findUserByEmail,
    getUserById,
    updateUserPreferences
}