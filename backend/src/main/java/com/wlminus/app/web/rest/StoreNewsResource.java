package com.wlminus.app.web.rest;

import com.wlminus.app.domain.StoreNews;
import com.wlminus.app.repository.StoreNewsRepository;
import com.wlminus.app.web.rest.errors.BadRequestAlertException;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link com.wlminus.app.domain.StoreNews}.
 */
@RestController
@RequestMapping("/api/store-news")
@Transactional
public class StoreNewsResource {

    private static final Logger LOG = LoggerFactory.getLogger(StoreNewsResource.class);

    private static final String ENTITY_NAME = "storeNews";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final StoreNewsRepository storeNewsRepository;

    public StoreNewsResource(StoreNewsRepository storeNewsRepository) {
        this.storeNewsRepository = storeNewsRepository;
    }

    /**
     * {@code POST  /store-news} : Create a new storeNews.
     *
     * @param storeNews the storeNews to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new storeNews, or with status {@code 400 (Bad Request)} if the storeNews has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<StoreNews> createStoreNews(@RequestBody StoreNews storeNews) throws URISyntaxException {
        LOG.debug("REST request to save StoreNews : {}", storeNews);
        if (storeNews.getId() != null) {
            throw new BadRequestAlertException("A new storeNews cannot already have an ID", ENTITY_NAME, "idexists");
        }
        storeNews = storeNewsRepository.save(storeNews);
        return ResponseEntity.created(new URI("/api/store-news/" + storeNews.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, storeNews.getId().toString()))
            .body(storeNews);
    }

    /**
     * {@code PUT  /store-news/:id} : Updates an existing storeNews.
     *
     * @param id the id of the storeNews to save.
     * @param storeNews the storeNews to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated storeNews,
     * or with status {@code 400 (Bad Request)} if the storeNews is not valid,
     * or with status {@code 500 (Internal Server Error)} if the storeNews couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<StoreNews> updateStoreNews(
        @PathVariable(value = "id", required = false) final UUID id,
        @RequestBody StoreNews storeNews
    ) throws URISyntaxException {
        LOG.debug("REST request to update StoreNews : {}, {}", id, storeNews);
        if (storeNews.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, storeNews.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!storeNewsRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        storeNews = storeNewsRepository.save(storeNews);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, storeNews.getId().toString()))
            .body(storeNews);
    }

    /**
     * {@code PATCH  /store-news/:id} : Partial updates given fields of an existing storeNews, field will ignore if it is null
     *
     * @param id the id of the storeNews to save.
     * @param storeNews the storeNews to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated storeNews,
     * or with status {@code 400 (Bad Request)} if the storeNews is not valid,
     * or with status {@code 404 (Not Found)} if the storeNews is not found,
     * or with status {@code 500 (Internal Server Error)} if the storeNews couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<StoreNews> partialUpdateStoreNews(
        @PathVariable(value = "id", required = false) final UUID id,
        @RequestBody StoreNews storeNews
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update StoreNews partially : {}, {}", id, storeNews);
        if (storeNews.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, storeNews.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!storeNewsRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<StoreNews> result = storeNewsRepository
            .findById(storeNews.getId())
            .map(existingStoreNews -> {
                if (storeNews.getContent() != null) {
                    existingStoreNews.setContent(storeNews.getContent());
                }
                if (storeNews.getIsActive() != null) {
                    existingStoreNews.setIsActive(storeNews.getIsActive());
                }

                return existingStoreNews;
            })
            .map(storeNewsRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, storeNews.getId().toString())
        );
    }

    /**
     * {@code GET  /store-news} : get all the storeNews.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of storeNews in body.
     */
    @GetMapping("")
    public List<StoreNews> getAllStoreNews() {
        LOG.debug("REST request to get all StoreNews");
        return storeNewsRepository.findAll();
    }

    /**
     * {@code GET  /store-news/:id} : get the "id" storeNews.
     *
     * @param id the id of the storeNews to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the storeNews, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<StoreNews> getStoreNews(@PathVariable("id") UUID id) {
        LOG.debug("REST request to get StoreNews : {}", id);
        Optional<StoreNews> storeNews = storeNewsRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(storeNews);
    }

    /**
     * {@code DELETE  /store-news/:id} : delete the "id" storeNews.
     *
     * @param id the id of the storeNews to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStoreNews(@PathVariable("id") UUID id) {
        LOG.debug("REST request to delete StoreNews : {}", id);
        storeNewsRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, true, ENTITY_NAME, id.toString()))
            .build();
    }
}
