// export default function PageIndicator({
//     pagesCount,
//     currentPage,
//     className = ""
// }: {
//     pagesCount: number;
//     currentPage: number;
//     className?: string;
// }) {
//     return (
//         <ul className={`flex items-center justify-end gap-1 pr-4 ${className}`}>
//             {Array(pagesCount)
//                 .fill(0)
//                 .map((_, index) => (
//                     <li
//                         className={`h-[2px] w-3 ${
//                             currentPage === index ? "bg-gray-100" : "bg-gray-600"
//                         }`}
//                         key={index}
//                     />
//                 ))}
//         </ul>
//     );
// }

// page-indicator.tsx
export default function PageIndicator({
    pagesCount,
    currentPage,
    className = ""
}: {
    pagesCount: number;
    currentPage: number;
    className?: string;
}) {
    return (
        <ul className={`flex items-center justify-end gap-2 pr-4 ${className}`}>
            {Array(pagesCount)
                .fill(0)
                .map((_, index) => (
                    <li
                        className={`h-[3px] w-6 transition-all duration-300 ${
                            currentPage === index ? "bg-white" : "bg-gray-600"
                        }`}
                        key={index}
                    />
                ))}
        </ul>
    );
}