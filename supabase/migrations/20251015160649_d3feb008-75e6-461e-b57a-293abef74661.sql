-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum for user roles
CREATE TYPE public.user_role_type AS ENUM ('student', 'faculty');

-- Create enum for admin roles
CREATE TYPE public.admin_role_type AS ENUM ('admin', 'operator');

-- Create profiles table for additional user information
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  role public.admin_role_type NOT NULL DEFAULT 'operator',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create users table for students and faculty
CREATE TABLE public.id_card_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role public.user_role_type NOT NULL,
  department TEXT NOT NULL,
  enrollment_number TEXT,
  employee_id TEXT,
  date_of_birth DATE,
  blood_group TEXT,
  address TEXT,
  photo_url TEXT,
  biometric_hash TEXT NOT NULL,
  encrypted_data TEXT NOT NULL,
  card_id TEXT UNIQUE NOT NULL,
  qr_code_data TEXT NOT NULL,
  chip_id TEXT UNIQUE NOT NULL,
  issue_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expiry_date TIMESTAMPTZ,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_id_card_users_updated_at
  BEFORE UPDATE ON public.id_card_users
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email,
    COALESCE((NEW.raw_user_meta_data->>'role')::admin_role_type, 'operator')
  );
  RETURN NEW;
END;
$$;

-- Create trigger for automatic profile creation on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.id_card_users ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check admin role
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
    AND role = 'admin'
  );
$$;

-- Create security definer function to check if user is authenticated
CREATE OR REPLACE FUNCTION public.is_authenticated()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
  );
$$;

-- RLS Policies for profiles table
CREATE POLICY "Users can view their own profile"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON public.profiles
  FOR SELECT
  USING (public.is_admin());

-- RLS Policies for id_card_users table
CREATE POLICY "Authenticated users can view all ID card users"
  ON public.id_card_users
  FOR SELECT
  USING (public.is_authenticated());

CREATE POLICY "Authenticated users can create ID card users"
  ON public.id_card_users
  FOR INSERT
  WITH CHECK (public.is_authenticated());

CREATE POLICY "Authenticated users can update ID card users"
  ON public.id_card_users
  FOR UPDATE
  USING (public.is_authenticated());

CREATE POLICY "Admins can delete ID card users"
  ON public.id_card_users
  FOR DELETE
  USING (public.is_admin());

-- Create indexes for better performance
CREATE INDEX idx_id_card_users_email ON public.id_card_users(email);
CREATE INDEX idx_id_card_users_role ON public.id_card_users(role);
CREATE INDEX idx_id_card_users_department ON public.id_card_users(department);
CREATE INDEX idx_id_card_users_card_id ON public.id_card_users(card_id);
CREATE INDEX idx_id_card_users_is_active ON public.id_card_users(is_active);
CREATE INDEX idx_id_card_users_created_at ON public.id_card_users(created_at DESC);

-- Create storage bucket for ID card photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('id-card-photos', 'id-card-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for ID card photos
CREATE POLICY "Authenticated users can view ID card photos"
  ON storage.objects
  FOR SELECT
  USING (
    bucket_id = 'id-card-photos'
    AND public.is_authenticated()
  );

CREATE POLICY "Authenticated users can upload ID card photos"
  ON storage.objects
  FOR INSERT
  WITH CHECK (
    bucket_id = 'id-card-photos'
    AND public.is_authenticated()
  );

CREATE POLICY "Authenticated users can update ID card photos"
  ON storage.objects
  FOR UPDATE
  USING (
    bucket_id = 'id-card-photos'
    AND public.is_authenticated()
  );

CREATE POLICY "Admins can delete ID card photos"
  ON storage.objects
  FOR DELETE
  USING (
    bucket_id = 'id-card-photos'
    AND public.is_admin()
  );