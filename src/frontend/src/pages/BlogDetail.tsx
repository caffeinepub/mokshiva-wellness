import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Tag, User } from "lucide-react";
import { motion } from "motion/react";
import { BLOG_POSTS } from "../data/mockData";

export default function BlogDetail() {
  const { id } = useParams({ from: "/blog/$id" });
  const post = BLOG_POSTS.find((p) => p.id === id);

  if (!post) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Article not found.</p>
          <Link to="/blog">
            <Button variant="outline">Back to Blog</Button>
          </Link>
        </div>
      </main>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <main>
      <section className="bg-primary text-white py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 text-sm"
              data-ocid="blog.link"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
            <Badge className="bg-white/20 text-white border-0 mb-4">
              {post.category}
            </Badge>
            <h1 className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-white/70 text-sm">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                {post.category}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-3xl">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-64 lg:h-96 object-cover rounded-2xl mb-10 shadow-hero"
          />
          <div className="prose prose-slate max-w-none">
            <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-medium">
              {post.excerpt}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {post.content}
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              At Mokshiva Wellness, we believe that true wellbeing comes from a
              holistic approach — nurturing not just the body but also the mind
              and spirit. Our practitioners are passionate about sharing this
              knowledge with our community in Hyderabad and beyond.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Whether you're just starting your wellness journey or looking to
              deepen an existing practice, we invite you to visit our studio at
              42 Jubilee Hills. Our doors are open Monday through Saturday, 6 AM
              to 8 PM.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <h3 className="font-bold text-foreground text-xl mb-6">
              More Articles
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to="/blog/$id"
                  params={{ id: r.id }}
                  className="flex gap-4 bg-card rounded-xl p-4 border border-border shadow-card hover:shadow-hero transition-shadow card-hover"
                  data-ocid="blog.link"
                >
                  <img
                    src={r.imageUrl}
                    alt={r.title}
                    className="w-20 h-20 object-cover rounded-lg shrink-0"
                  />
                  <div>
                    <Badge variant="outline" className="text-xs mb-2">
                      {r.category}
                    </Badge>
                    <p className="font-semibold text-foreground text-sm leading-snug line-clamp-2">
                      {r.title}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
