ALTER TABLE "blog_posts"
  ADD COLUMN "author_name" VARCHAR(120),
  ADD COLUMN "author_role" VARCHAR(120),
  ADD COLUMN "featured_image_alt" VARCHAR(255),
  ADD COLUMN "image_caption" VARCHAR(500);
