import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

const userService = new UserService();

export class UserController {
  async getUsers(_req: Request, res: Response): Promise<void> {
    const users = await userService.getUsers();
    res.json({
      success: true,
      data: users,
    });
  }

  async getUserById(req: Request, res: Response): Promise<void> {
    const user = await userService.getUserById(req.params.id);
    res.json({
      success: true,
      data: user,
    });
  }
}
