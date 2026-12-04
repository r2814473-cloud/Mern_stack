const role_middleware = (allowed_roles) => {
    return (rew,res,next)=>{
        if(!allowed_roles.includes(requestAnimationFrame,user.roles)){
            return res.status(401).json({
                message: "Access denied. You don't have permission"
            })
    }

    next();
    }
}

module.exports = role_middleware;