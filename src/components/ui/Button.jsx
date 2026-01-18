

const Button =({children,className})=>{
    return (
        <>
        <div className={`p-2 ${className}`}>
            {children}
        </div>
        </>
    )
}
export default Button