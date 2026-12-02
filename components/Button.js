// export default function Button({ className = "", children, onClick }) {
//     return (
//         <button
//             onClick={onClick}
//             className={`px-6 py-3 text-white bg-green-950 rounded-xl transition-transform duration-300 hover:scale-105 hover:cursor-pointer ${className}`}>

//             {children}
//         </button>
//     )
// }

// organize way like professional coder

// const variants = {
//     default: "text-white bg-green-950",
//     stroke: "text-green-900 border border-green-950",
// };

// export default function Button({
//     variant = "default",
//     className = "",
//     children,
//     ...props
// }) {

//     console.log(props)

//     const baseStyles =
//         "px-6 py-3 rounded-xl transition-transform duration-300 hover:scale-105 hover:cursor-pointer";

//     return (
//         <button
//             className={`${baseStyles} ${variants[variant]} ${className}`}
//             {...props}
//         >
//             {children}
//         </button>
//     );
// }





export default function Button({
    className = "",
    children,
    onClick = undefined,
}) {
    return (
        <button
            onClick={onClick}
            className={`px-6 py-3 text-white bg-green-950 rounded-xl transition-transform duration-300 hover:scale-105 hover:cursor-pointer ${className}`}
        >
            {children}
        </button>
    );
}

