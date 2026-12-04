import Link from "next/link";
import { FaLeaf } from "react-icons/fa6";

const Logo = () => {
	return (
		<Link
			href="/"
			className="flex items-center gap-2 text-lg sm:text-xl font-bold font-display text-[#1f6b43] pl-0"
		>
			<FaLeaf aria-hidden /> Shobuj Circle
		</Link>
	);
};

export default Logo;
