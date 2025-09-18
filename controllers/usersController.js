// controllers/usersController.js
const usersStorage = require("../storages/usersStorage");

const { body, query, validationResult } = require("express-validator");

const ERRORS = {
  ALPHA_ERR: "must only contain letters.",
  LENGTH_ERR: "must be between 1 and 10 chracters.",
  EMAIL_ERR: "is not valid format",
  AGE_ERR: "must be between 18 and 120",
  BIO_ERR: "can be at maximum 200 characters",
  SEARCH_ERR: "need at least one field to filter",
};

const validateUser = [
  body("firstName")
    .trim()
    .isAlpha()
    .withMessage(`First name ${ERRORS.ALPHA_ERR}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`First name ${ERRORS.LENGTH_ERR}`),
  body("lastName")
    .trim()
    .isAlpha()
    .withMessage(`Last name ${ERRORS.ALPHA_ERR}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`Last name ${ERRORS.LENGTH_ERR}`),
  body("email").trim().isEmail().withMessage(`Email ${ERRORS.EMAIL_ERR}`),
  body("age")
    .optional({ values: "falsy" })
    .trim()
    .isInt({ min: 18, max: 120 })
    .withMessage(`Age ${ERRORS.AGE_ERR}`),
  body("bio")
    .optional({ values: "falsy" })
    .isLength({ max: 200 })
    .withMessage(`Bio ${ERRORS.BIO_ERR}`),
];

const validateSearch = [
  query().custom((value, { req }) => {
    const { firstName, lastName, email } = req.query;

    if (!firstName && !lastName && !email) {
      throw new Error(`Search ${ERRORS.SEARCH_ERR}`);
    }

    return true;
  }),
];

exports.usersListGet = (req, res) => {
  res.render("index", {
    title: "User list",
    users: usersStorage.getUsers(),
  });
};

exports.usersCreateGet = (req, res) => {
  res.render("createUser", {
    title: "Create user",
  });
};

exports.usersCreatePost = [
  validateUser,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("createUser", {
        title: "Create user",
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, bio } = req.body;
    usersStorage.addUser({ firstName, lastName, email, age, bio });
    res.redirect("/");
  },
];

exports.usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  res.render("updateUser", {
    title: "Update user",
    user,
  });
};

exports.usersUpdatePost = [
  validateUser,
  (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update user",
        user,
        errors: errors.array(),
      });
    }

    const { firstName, lastName, email, age, bio } = req.body;
    usersStorage.updateUser(req.params.id, {
      firstName,
      lastName,
      email,
      age,
      bio,
    });
    res.redirect("/");
  },
];

exports.usersDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

exports.usersSearchGet = [
  validateSearch,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("search", {
        title: "Search",
        errors: errors.array(),
        users: usersStorage.getUsers(),
      });
    }

    const { firstName, lastName, email } = req.query;

    const users = usersStorage.getUsers().filter((user) => {
      return (
        (!firstName && !lastName && !email) ||
        ((!firstName ||
          user.firstName.toLowerCase().includes(firstName.toLowerCase())) &&
          (!lastName ||
            user.lastName.toLowerCase().includes(lastName.toLowerCase())) &&
          (!email || user.email.toLowerCase().includes(email.toLowerCase())))
      );
    });

    return res.status(200).render("search", {
      title: "Search",
      users: users,
    });
  },
];
