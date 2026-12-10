-- Themes 11 and 12 are the two floral cards. Widen the guard so an invitation
-- can point at them, and start new invitations on the letterpress card.
alter table public.invitations drop constraint if exists invitations_theme_id_check;

alter table public.invitations
  add constraint invitations_theme_id_check check (theme_id between 1 and 12);

alter table public.invitations alter column theme_id set default 11;
