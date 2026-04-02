import SideNavigation from "../_components/SideNavigation";

export default function Layout({children}){
    return <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] h-full gap-4 lg:gap-12">
        <SideNavigation/>
        <div className="py-1 px-4 lg:px-0 lg:py-1">{children}</div>
    </div>
}
