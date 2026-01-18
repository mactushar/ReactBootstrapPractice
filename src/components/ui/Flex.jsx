const Flex  = ({children,className})=>{
    return (
        <>
        <div className={` text-center px-4 float-end rounded-3 ${className}`}>{children}</div>
        </>
    )

}
export default Flex