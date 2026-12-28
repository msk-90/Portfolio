import { Link } from "react-router-dom"

export function ButtonLink({ to, variant = "primary", className = "", children, ...props }) {
  return <Link className={`button button-${variant} ${className}`} to={to} {...props}>{children}</Link>
}

export function Button({ variant = "primary", className = "", children, ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>
}
