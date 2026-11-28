// Routes : URLs → contrôleurs. Version courte grâce à un wrapper async.
import { Router } from 'express';
import * as controller from '../controllers/itemController.js';

export const itemRoutes = Router();
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);

itemRoutes.get('/', wrap(controller.lister));
itemRoutes.post('/', wrap(controller.creer));
itemRoutes.put('/:id', wrap(controller.modifier));
itemRoutes.delete('/:id', wrap(controller.supprimer));
