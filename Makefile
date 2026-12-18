.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1861 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1861 demo
grafico:
	./bin/ara1861 grafico > assets/grafico.svg
serve:
	./bin/ara1861 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1861 grafico > /tmp/ara1861-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1861-grafico-check.svg
	./bin/ara1861 demo > /dev/null
	./bin/ara1861 notebook exemplo/voyage.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
