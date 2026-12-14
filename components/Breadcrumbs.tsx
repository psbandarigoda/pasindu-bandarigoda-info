import Link from "next/link";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";
import { JsonLd } from "./JsonLd";

type BreadcrumbsProps = {
    crumbs: Crumb[];
    visible?: boolean;
};

export function Breadcrumbs({ crumbs, visible = false }: BreadcrumbsProps) {
    return (
        <>
            <JsonLd data={breadcrumbJsonLd(crumbs)} />
            {visible && (
                <nav className="breadcrumbs" aria-label="Breadcrumb">
                    <ol>
                        {crumbs.map((crumb, index) => (
                            <li key={crumb.path}>
                                {index === crumbs.length - 1 ? (
                                    <span aria-current="page">{crumb.name}</span>
                                ) : (
                                    <Link href={crumb.path}>{crumb.name}</Link>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>
            )}
        </>
    );
}
