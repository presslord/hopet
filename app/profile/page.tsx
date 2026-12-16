import { redirect } from "next/navigation";
import { getCurrentUser } from "@/src/lib/auth/session";

export default async function ProfilePage() {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    switch (user.role) {
        case "admin":
            redirect("/admin");

        case "volunteer":
            redirect("/volunteer");

        case "shelter":
            redirect("/shelter");

        default:
            redirect("/login");
    }
}
