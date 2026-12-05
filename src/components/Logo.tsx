import { FaLeaf } from "react-icons/fa6";
import ScrollTopLink from "./ScrollTopLink";

const Logo = () => {
	return (
		<ScrollTopLink
			href="/"
			className="flex items-center gap-2 text-lg sm:text-xl font-bold font-display text-[#1f6b43] pl-0"
		>
			<FaLeaf aria-hidden /> Shobuj Circle
		</ScrollTopLink>
	);
};

export default Logo;
