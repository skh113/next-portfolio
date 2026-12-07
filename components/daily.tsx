import { icons, Pin } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ContentMetadata } from '@/lib/content';
import { formatDate } from '@/lib/utils';

export default function Daily({ posts }: { posts: ContentMetadata[] }) {
  return (
    <ul className='grid md:grid-cols-2 grid-cols-1 gap-4'>
      {posts.map(post => {
        const Icon = post.icon
          ? icons[post.icon as keyof typeof icons]
          : undefined;

        return (
          <li key={post.slug}>
            <Link href={`/daily/${post.slug}`} className='group block'>
              <Card className='p-4 transition-colors bg-accent/10 hover:bg-accent/30'>
                <CardContent className='p-0'>
                  <div className='flex items-center gap-2'>
                    {Icon && (
                      <Icon className='size-4 shrink-0 text-muted-foreground' />
                    )}
                    <p className='line-clamp-1 font-semibold'>{post.title}</p>
                    {post.pinned && (
                      <Pin
                        aria-label='Pinned'
                        className='ml-auto size-3.5 shrink-0 text-muted-foreground'
                      />
                    )}
                  </div>
                  <p className='mt-1 line-clamp-4 text-sm font-light text-balance text-muted-foreground'>
                    {post.summary}
                  </p>
                  {post.publishedAt && (
                    <p className='mt-1 text-xs font-light '>
                      {formatDate(post.publishedAt)}
                    </p>
                  )}
                </CardContent>
              </Card>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
