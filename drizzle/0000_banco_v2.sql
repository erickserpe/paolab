CREATE TABLE `avaliacoes` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`deleted_at` text,
	`user_id` text,
	`fornada_id` text NOT NULL,
	`geral` integer NOT NULL,
	`miolo` integer NOT NULL,
	`crosta` integer NOT NULL,
	FOREIGN KEY (`fornada_id`) REFERENCES `fornadas`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `avaliacoes_fornada_idx` ON `avaliacoes` (`fornada_id`);--> statement-breakpoint
CREATE TABLE `fornadas` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`deleted_at` text,
	`user_id` text,
	`nome` text NOT NULL,
	`categoria` text NOT NULL,
	`data` text NOT NULL,
	`farinha_id` text,
	`farinha_g` real NOT NULL,
	`hidratacao_pct` real NOT NULL,
	`fermentacao_horas` real NOT NULL,
	`levain_pct` real NOT NULL,
	`temperatura_c` real,
	`umidade_pct` real,
	`observacoes` text,
	`favorito` integer DEFAULT false NOT NULL,
	FOREIGN KEY (`farinha_id`) REFERENCES `ingredientes`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `fornadas_data_idx` ON `fornadas` (`data`);--> statement-breakpoint
CREATE INDEX `fornadas_farinha_idx` ON `fornadas` (`farinha_id`);--> statement-breakpoint
CREATE TABLE `ingredientes` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`updated_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	`deleted_at` text,
	`user_id` text,
	`tipo` text DEFAULT 'farinha' NOT NULL,
	`nome` text NOT NULL,
	`marca` text,
	`proteina_pct` real,
	`observacoes` text
);
--> statement-breakpoint
CREATE INDEX `ingredientes_tipo_idx` ON `ingredientes` (`tipo`);