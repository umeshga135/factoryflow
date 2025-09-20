import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account and application settings.
          </p>
        </div>
        <Card className="flex flex-col items-center justify-center p-8 text-center min-h-[400px]">
            <CardHeader>
                <div className="mx-auto bg-secondary p-4 rounded-full">
                    <SettingsIcon className="h-12 w-12 text-muted-foreground" />
                </div>
                <CardTitle className="mt-4">Settings</CardTitle>
                <CardDescription>
                    This feature is under development. Customize your experience here soon.
                </CardDescription>
            </CardHeader>
        </Card>
    </div>
  );
}
