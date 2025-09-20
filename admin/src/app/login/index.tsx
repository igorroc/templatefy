import type { TAuthLogin } from "@templatefy/server";
import { auth } from "@templatefy/shared";
import { GalleryVerticalEnd } from "lucide-react";
import { toast } from "sonner";
import { AuthForm } from "@/components/forms/auth-form.tsx";

export function Login() {
	async function handleLogin(data: TAuthLogin) {
		const response = await auth.signIn.email({
			email: data.email,
			password: data.password,
		});

		if (response.error) {
			toast.error(response.error.message);
			return;
		}

		toast.success(`Logged successfully as ${response.data?.user?.name}!`);
	}

	return (
		<div className="bg-black grid min-h-svh lg:grid-cols-2">
			<div className="flex flex-col gap-4 p-6 md:p-10">
				<div className="flex justify-center gap-2 md:justify-start">
					<a href="/" className="flex items-center gap-2 font-medium">
						<div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
							<GalleryVerticalEnd className="size-4" />
						</div>
						Template.fy
					</a>
				</div>
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-xs">
						<AuthForm handleForm={handleLogin} />
					</div>
				</div>
			</div>
			<div className="bg-muted relative hidden lg:block">
				<div className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale" />
			</div>
		</div>
	);
}
