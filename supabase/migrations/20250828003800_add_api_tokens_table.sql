CREATE TABLE "public"."api_tokens" (
    "id" "uuid" DEFAULT "gen_random_uuid"() NOT NULL,
    "user_id" "uuid" NOT NULL,
    "token" "text" NOT NULL,
    "created_at" timestamp with time zone DEFAULT "now"() NOT NULL,
    "last_used_at" timestamp with time zone,
    CONSTRAINT "api_tokens_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "api_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE
);

ALTER TABLE "public"."api_tokens" OWNER TO "postgres";

CREATE UNIQUE INDEX "api_tokens_user_id_key" ON "public"."api_tokens" USING "btree" ("user_id");

ALTER TABLE "public"."api_tokens" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow users to manage their own API tokens" ON "public"."api_tokens" FOR ALL USING (("auth"."uid"() = "user_id"));
