import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"

export function NotFound() {
  return <><PageMeta title="Page not found" description="The page you requested could not be found." /><section className="not-found container"><p className="eyebrow">404 error</p><h1>Page not found</h1><p className="body-copy">This address does not match a portfolio page.</p><Link className="button button-primary" to="/">Return home</Link></section></>
}
