import { cn } from "@templatefy/shared";
import { Button } from "@templatefy/shared";
import { Input } from "@templatefy/shared";
import { Label } from "@templatefy/shared";

import { typeboxResolver } from "@hookform/resolvers/typebox";
import { type TAuthLogin, authLoginModel } from "@templatefy/server";
import type { ComponentProps } from "react";
import { useForm } from "react-hook-form";

type LoginFormProps = {
	handleForm: (data: TAuthLogin) => Promise<void>;
};

export function AuthForm({
	className,
	handleForm,
	...props
}: ComponentProps<"form"> & LoginFormProps) {
	const { register, handleSubmit } = useForm({
		resolver: typeboxResolver(authLoginModel),
	});

	return (
		<form
			className={cn("flex flex-col gap-6", className)}
			onSubmit={handleSubmit((data) => handleForm(data))}
			{...props}
		>
			<div className="flex flex-col items-center gap-2 text-center">
				<h1 className="text-2xl font-bold">Admin only</h1>
				<p className="text-muted-foreground text-sm text-balance">
					Enter your credentials to access the admin panel
				</p>
			</div>
			<div className="grid gap-6">
				<div className="grid gap-3">
					<Label htmlFor="email">Email</Label>
					<Input
						id="email"
						type="email"
						placeholder={`admin@${window.location.hostname}`}
						{...register("email", { required: true })}
					/>
				</div>
				<div className="grid gap-3">
					<div className="flex items-center">
						<Label htmlFor="password">Password</Label>
					</div>
					<Input
						id="password"
						type="password"
						{...register("password", { required: true })}
					/>
				</div>
				<Button type="submit" className="w-full">
					Login
				</Button>
			</div>
		</form>
	);
}
