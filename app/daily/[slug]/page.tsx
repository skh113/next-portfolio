import { ArrowLeftIcon } from '@radix-ui/react-icons';
import { icons } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MDXContent from '@/components/mdx-content';
import { getAllContents, getContentBySlug } from '@/lib/content';
import { formatDate } from '@/lib/utils';

export async function generateStaticParams() {
  const posts = await getAllContents('daily');
  return posts.map(post => ({ slug: post.slug }));
}

export default async function DailyPost({
  params
}: PageProps<'/daily/[slug]'>) {
  const { slug } = await params;
  const post = await getContentBySlug('daily', slug);

  if (!post) notFound();

  const { content, metadata } = post;
  const { title, image, author, publishedAt, icon, pinned } = metadata;
  const Icon = icon ? icons[icon as keyof typeof icons] : undefined;

  return (
    <section className='pb-20 pt-32'>
      <div className='container max-w-3xl'>
        <Link
          href='/daily'
          className='mb-8 inline-flex items-center gap-2 text-sm font-light text-muted-foreground transition-colors hover:text-foreground'
        >
          <ArrowLeftIcon className='h-5 w-5' />
          <span>Back to daily</span>
        </Link>

        {image && (
          <div className='relative mb-6 h-96 w-full overflow-hidden rounded-lg'>
            <Image
              src={image}
              alt={title || ''}
              className='object-cover'
              fill
            />
          </div>
        )}

        <header>
          <div className='flex items-center gap-3'>
            {Icon && <Icon className='size-7 shrink-0 text-muted-foreground' />}
            <h1 className='title'>{title}</h1>
          </div>
          <p className='mt-3 text-xs text-muted-foreground'>
            {author} / {formatDate(publishedAt ?? '')}
          </p>
        </header>

        <main className='prose text-pretty mt-16 dark:prose-invert'>
          <MDXContent source={content} />
        </main>
      </div>
    </section>
  );
}

// Open Graph Metadata
export async function generateMetadata({ params }: PageProps<'/daily/[slug]'>) {
  const { slug } = await params;
  const post = await getContentBySlug('daily', slug);

  if (!post) {
    return {
      title: 'Daily post not found'
    };
  }

  const { metadata } = post;
  const { title, summary, image } = metadata;

  return {
    title,
    description: summary,
    openGraph: {
      title,
      description: summary,
      images: image ? [{ url: image }] : [],
      type: 'article'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: summary,
      images: image ? [image] : []
    }
  };
}
