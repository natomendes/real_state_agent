-- Trigger function to automatically create a profile on new user signup.

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE    
	v_raw_meta_name TEXT;
  v_raw_meta_data JSONB;
BEGIN
  v_raw_meta_data := NEW.raw_user_meta_data;
  -- Extract name from metadata
  v_raw_meta_name := COALESCE(
    v_raw_meta_data->>'name',
    v_raw_meta_data->>'full_name',
    v_raw_meta_data->>'display_name',
    split_part(new.email, '@', 1) -- fallback to email username
  );

	INSERT INTO public.profiles (id, full_name)
	VALUES (new.id, v_raw_meta_name);
	RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach the trigger to the auth.users table.
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();