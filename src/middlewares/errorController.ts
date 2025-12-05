import type { Request, Response, NextFunction } from "express"

const errorController = (err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).json({

    })
}