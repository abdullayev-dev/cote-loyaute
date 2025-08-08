import { HiMagnifyingGlass, HiShoppingBag, HiUser } from "react-icons/hi2"
import clsx from "clsx"
import { TransitionLink } from "./TransitionLink"

type NavIconsProps = {
  className?: string
  tabIndex?: number
  cartCount?: number
}

const NavIcons = ({ className = "", tabIndex, cartCount = 0 }: NavIconsProps) => (
  <div className={clsx("flex items-center gap-8", className)}>
    <TransitionLink
      href="/search"
      aria-label="Search"
      tabIndex={tabIndex}
      className="relative text-white"
    >
      <HiMagnifyingGlass size={24} />
    </TransitionLink>

    <TransitionLink
      href="/account"
      aria-label="Account"
      tabIndex={tabIndex}
      className="relative text-white"
    >
      <HiUser size={24} />
    </TransitionLink>

    <TransitionLink
      href="/cart"
      aria-label="Cart"
      tabIndex={tabIndex}
      className="relative text-white"
    >
      <HiShoppingBag size={24} />
      {cartCount > 0 && (
        <span className="absolute -top-1 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
          {cartCount}
        </span>
      )}
    </TransitionLink>
  </div>
)

export default NavIcons
