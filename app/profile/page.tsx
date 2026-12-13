import ProfileHero from "@/components/profile/ProfileHero";
import ProfileStats from "@/components/profile/ProfileStats";
import VolunteerAction from "@/components/profile/VolunteersAction";
import { profile } from "@/data/profile";
import { getPublishedShelters } from "@/src/lib/db/shelters";
import { getCurrentUser } from "@/src/lib/auth/session";

export default async function ProfilePage() {
    const user = await getCurrentUser();
    const shelters = user ? await getPublishedShelters():[];
    return (
        <div className="space-y-6">
            <ProfileHero profile={profile}/>
            <ProfileStats volunteerDays={profile.volunteerDays} city={profile.city} />
            <VolunteerAction shelters={shelters} isLogIn = {Boolean(user)}/>
        </div>
    );
}