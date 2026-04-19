import { NextResponse } from 'next/server';
import { unlink } from 'fs/promises';
import path from 'path';
import dbConnect from '@/src/lib/dbConnect';
import Media from '@/src/models/Media';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    
    const media = await Media.findById(id);
    if (!media) {
      return NextResponse.json({ success: false, error: 'Media not found' }, { status: 404 });
    }

    // Attempt to delete file from filesystem
    try {
      const filePath = path.join(process.cwd(), 'public', media.url);
      await unlink(filePath);
    } catch (err) {
      console.error('Failed to delete physical file:', err);
      // Continue with DB deletion even if file is already gone
    }

    await Media.findByIdAndDelete(id);

    return NextResponse.json({ success: true, data: {} });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
