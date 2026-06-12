package com.study.gallery.dto;

import com.study.gallery.domain.Gallery;
import com.study.gallery.domain.GalleryImage;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class GalleryConverterImpl implements GalleryConverter {

    @Override
    public GalleryResponse toResponse(Gallery gallery) {
        if ( gallery == null ) {
            return null;
        }

        String createdAt = null;
        List<GalleryImageResponse> images = null;
        Long id = null;
        Long categoryId = null;
        String categoryName = null;
        String writer = null;
        String title = null;
        String content = null;
        int viewCount = 0;
        GalleryImageResponse thumbnail = null;

        createdAt = gallery.getCreatedAtDisplay();
        images = galleryImageListToGalleryImageResponseList( gallery.getImages() );
        id = gallery.getId();
        categoryId = gallery.getCategoryId();
        categoryName = gallery.getCategoryName();
        writer = gallery.getWriter();
        title = gallery.getTitle();
        content = gallery.getContent();
        viewCount = gallery.getViewCount();
        thumbnail = toImageResponse( gallery.getThumbnail() );

        GalleryResponse galleryResponse = new GalleryResponse( id, categoryId, categoryName, writer, title, content, viewCount, createdAt, images, thumbnail );

        return galleryResponse;
    }

    @Override
    public GalleryImageResponse toImageResponse(GalleryImage image) {
        if ( image == null ) {
            return null;
        }

        Long id = null;
        String originalName = null;
        String storedName = null;
        int sortOrder = 0;

        id = image.getId();
        originalName = image.getOriginalName();
        storedName = image.getStoredName();
        sortOrder = image.getSortOrder();

        GalleryImageResponse galleryImageResponse = new GalleryImageResponse( id, originalName, storedName, sortOrder );

        return galleryImageResponse;
    }

    protected List<GalleryImageResponse> galleryImageListToGalleryImageResponseList(List<GalleryImage> list) {
        if ( list == null ) {
            return new ArrayList<GalleryImageResponse>();
        }

        List<GalleryImageResponse> list1 = new ArrayList<GalleryImageResponse>( list.size() );
        for ( GalleryImage galleryImage : list ) {
            list1.add( toImageResponse( galleryImage ) );
        }

        return list1;
    }
}
