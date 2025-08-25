export function redirectPath(path) {
     return (
          <div>
               <Link href={path}>Back to {path}</Link>
          </div>
     )
}