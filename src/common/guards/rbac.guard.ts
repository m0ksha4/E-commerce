import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PermissionsRepository } from "src/models/permissions/permissions.repository";

@Injectable()
export class RBACGuard implements CanActivate{
    constructor(
        private readonly permissionRepo:PermissionsRepository,
    private readonly reflector:Reflector){}
   async canActivate(context: ExecutionContext): Promise<boolean> {
        //req 
        const request = context.switchToHttp().getRequest()
        const action = this.reflector.get("action",
        context.getHandler())
        //get all permission for user 
       const userPermissions =await this.permissionRepo.getOne({userId:request.user.sub})
    
   if(!userPermissions?.permissions.includes(action))
    {throw new UnauthorizedException(`you are not alloewd ${action}`)}
    return true
    }
    
}