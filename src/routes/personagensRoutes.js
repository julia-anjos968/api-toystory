import express from "express";
import { GetAllPersonagens, getPersonagemById, createPersonagem, deletePersonagem, updatePersonagem} from "./../controllers/personagensController.js";

const router = express.Router();

router.get("/", GetAllPersonagens);
router.get("/:id", getPersonagemById);
router.post("/", createPersonagem);
router.delete("/:id", deletePersonagem);
router.put("/:id", updatePersonagem);

export default router;