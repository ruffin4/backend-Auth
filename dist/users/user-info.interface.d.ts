export interface UserInfo {
    user_id: string;
    user_pseudo: string;
    user_email: string;
    user_phone: string;
    municipality_id: string;
    id_citizen: string;
    roles: {
        role_id: number;
        role_slug: string;
        permissions: string;
        application: {
            app_id: number;
        };
    }[];
}
