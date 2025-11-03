const users = [
    { id: 1, name: "Nika", age: 20, email: "nika@example.com", eyeColor: "brown" },
    { id: 2, name: "Anna", age: 25, email: "anna@example.com", eyeColor: "blue" },
    { id: 3, name: "Luka", age: 29, email: "luka@example.com", eyeColor: "green" },
];

const pagination = (req, res) => {
    let { page = 1, take = 5 } = req.query;
    take = take > 10 ? 10 : Number(take);

    const start = (page - 1) * take;
    const end = page * take;

    res.json({
        message: "success",
        total: users.length,
        page: Number(page),
        take,
        data: users.slice(start, end),
    });
};

const getById = (req, res) => {
    const { id } = req.params;
    const user = users.find((u) => u.id === Number(id));

    if (!user) {
        return res.status(404).json({ message: "not found (invalid ID)", data: null });
    }

    res.json({ message: "success", data: user });
};

const createUser = (req, res) => {
    const { name, age, email, eyeColor } = req.body;

    if (!name || !age)
        return res.status(400).json({ message: "name and age are required", data: null });

    if (typeof age !== "number" || age < 10 || age > 30)
        return res.status(400).json({ message: "age must be between 10 and 30", data: null });

    const lastId = users[users.length - 1]?.id || 0;

    const newUser = {
        id: lastId + 1,
        name,
        age,
        email: email || null,
        eyeColor: eyeColor || null,
    };

    users.push(newUser);

    res.json({ message: "added successfully", data: newUser });
};

const deleteUser = (req, res) => {
    const { id } = req.params;
    const index = users.findIndex((u) => u.id === Number(id));

    if (index === -1) {
        return res.status(404).json({ message: "id is invalid", data: null });
    }

    const deleted = users.splice(index, 1);
    res.json({ message: "deleted successfully", data: deleted });
};

const updateUser = (req, res) => {
    const { id } = req.params;
    const { name, age, email, eyeColor } = req.body;

    const index = users.findIndex((u) => u.id === Number(id));
    if (index === -1) {
        return res.status(404).json({ message: "id is invalid", data: null });
    }

    if (age !== undefined) {
        if (typeof age !== "number" || age < 10 || age > 30) {
            return res.status(400).json({ message: "age must be between 10 and 30", data: null });
        }
    }

    users[index] = {
        ...users[index],
        name: name || users[index].name,
        age: age || users[index].age,
        email: email || users[index].email,
        eyeColor: eyeColor || users[index].eyeColor,
    };

    res.json({ message: "updated successfully", data: users[index] });
};

module.exports = {
    pagination,
    getById,
    createUser,
    deleteUser,
    updateUser,
};