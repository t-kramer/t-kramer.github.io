# Checks the `materials` of each course in _teachings/ at build time, and switches on al_marimo for courses with notebooks.
# Warns when a material has an unknown `type`, lacks the field its type needs, or points at a `file` that doesn't exist.
Jekyll::Hooks.register :site, :post_read do |site|
  # The field each type needs: slides are PDFs in the repo (the viewer can't load other sites' files); notebooks are a
  # Jupyter notebook exported to HTML (`file`) or a marimo URL; handouts and links take either.
  needs = { "slides" => %w[file], "handout" => %w[file url], "notebook" => %w[file url], "link" => %w[url file] }

  site.collections["teachings"]&.docs&.each do |doc|
    materials = doc.data["materials"] || []

    materials.each do |material|
      where = "#{doc.relative_path}: \"#{material['name'] || '(unnamed)'}\""
      fields = needs[material["type"]]
      if fields.nil?
        Jekyll.logger.warn "Teaching material:", "#{where} has type \"#{material['type']}\"; use one of: #{needs.keys.join(', ')}"
      elsif fields.none? { |field| material[field] }
        Jekyll.logger.warn "Teaching material:", "#{where} (#{material['type']}) needs `#{fields.join('` or `')}`"
      end
      if material["file"] && !File.exist?(site.in_source_dir(material["file"]))
        Jekyll.logger.warn "Teaching material:", "#{where} file not found: #{material['file']}"
      end
    end

    # al_marimo only adds its styles to pages with `marimo: true`; set it so marimo notebooks never render unstyled
    doc.data["marimo"] = true if materials.any? { |material| material["type"] == "notebook" && material["file"].nil? }
  end
end
