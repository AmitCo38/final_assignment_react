
import { registerService, loginService } from "../services/users.service.js";

export function register(req,res){

    try{
        const { username, password } = req.body;

        const user = registerService(username, password);

        res.status(201).json(user);
    }

    catch(error){
        res.status(400).json({message: error.message});
    }
}

export function login(req,res){

    try{
        const { username, password } = req.body;

        const user = loginService(username, password);

        res.status(200).json(user);
    }

    catch(error){
        res.status(401).json({message: error.message});
    }
}
