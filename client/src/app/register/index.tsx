import { AuthForm } from "@/components/forms/auth-form.tsx";
import type { TAuthLogin } from "@templatefy/server";
import { auth } from "@templatefy/shared";
import { GalleryVerticalEnd } from "lucide-react";
import { toast } from "sonner";

export function Register() {
	async function handleRegister(data: TAuthLogin) {
		const response = await auth.signUp.email({
			name: data.name ?? data.email.split("@")[0],
			email: data.email,
			password: data.password,
		});

		if (response.error) {
			toast.error(response.error.message);
			return;
		}

		toast.success(
			"Account created successfully! Please check your email to verify your account.",
		);
	}

	return (
		<div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<a href="/" className="flex items-center gap-2 self-center font-medium">
					<div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
						<GalleryVerticalEnd className="size-4" />
					</div>
					Template.fy
				</a>
				<AuthForm handleForm={handleRegister} mode={"register"} />
			</div>
		</div>
	);
}
