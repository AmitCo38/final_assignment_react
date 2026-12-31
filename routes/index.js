import express from "express";
import itemsRoutes from "./items.routes.js";
import externalRoutes from "./external.routes.js";
import usersRoutes from "./users.routes.js";

const router = express.Router();

router.use("/movies", itemsRoutes); // עבור סרטים

router.use("/users", usersRoutes);// עבור routes שמגיעים ממקור חיצוני: quotes + trivia

router.use("/", externalRoutes);

export default router;





