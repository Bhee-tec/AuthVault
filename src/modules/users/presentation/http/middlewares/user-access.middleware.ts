export const userAccessMiddleware = (roles: string[]) => {
    return (req: any, res: any, next: any) => {
      const user = req.user;
  
      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }
  
      const hasRole = user.roles?.some((r: string) =>
        roles.includes(r)
      );
  
      if (!hasRole) {
        return res.status(403).json({ message: "Forbidden" });
      }
  
      next();
    };
  };